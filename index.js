require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');//import করতে হবে

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection URI
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.4u6lkgk.mongodb.net/?appName=Cluster0`;

// MongoClient instance
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect to the database
    // await client.connect();
    console.log('✅ MongoDB Connected Successfully');
    
		// ✅ Ping the database
    // await client.db('main').command({ ping: 1 });
    // console.log("Pinged your deployment. You successfully connected to MongoDB!");
		
    // Select database and collection
    const db = client.db(process.env.DB_NAME);//or const db = client.db("DBname");
    const coursesCollection = db.collection('courses');

    // ✅ CREATE (POST)
    app.post('/add-course', async (req, res) => {
      try {
        const newUser = req.body;
        const result = await coursesCollection.insertOne(newUser);
        res.status(201).json(result);
      } catch (err) {
        res.status(500).json({ message: 'Failed to create user', error: err });
      }
    });

    // ✅ READ ALL (GET)
    app.get('/courses', async (req, res) => {
      try {
        const courses = await coursesCollection.find().toArray();
        res.json(courses);
      } catch (err) {
        res.status(500).json({ message: 'Failed to fetch users', error: err });
      }
    });

    // ✅ READ ONE (GET by ID)
    app.get('/course/:id', async (req, res) => {
      try {
        const id = req.params.id;
        const course = await coursesCollection.findOne({ _id: new ObjectId(id) });
        if (!course) return res.status(404).json({ message: 'User not found' });
        res.json(course);
      } catch (err) {
        res.status(500).json({ message: 'Error finding user', error: err });
      }
    });

    // // ✅ UPDATE (PUT/PATCH)
    // app.patch('/api/users/:id', async (req, res) => {
    //   try {
    //     const id = req.params.id;
    //     const updatedData = req.body;
    //     const result = await usersCollection.updateOne(
    //       { _id: new ObjectId(id) },
    //       { $set: updatedData }
    //     );
    //     res.json(result);
    //   } catch (err) {
    //     res.status(500).json({ message: 'Failed to update user', error: err });
    //   }
    // });

    // ✅ DELETE
    app.delete('/course/:id', async (req, res) => {
      try {
        const id = req.params.id;
        const result = await coursesCollection.deleteOne({ _id: new ObjectId(id) });
        res.json(result);
      } catch (err) {
        res.status(500).json({ message: 'Failed to delete user', error: err });
      }
    });

    // Test Route
    app.get('/', (req, res) => {
      res.send('🚀 CRUD Server (MongoClient) is Running Successfully!');
    });

    // Start the Server
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });

  } catch (err) {
    console.error('❌ MongoDB Connection Error:', err);
  }
}

run().catch(console.dir);

