// const mongoose = require('mongoose');
// const dotenv = require('dotenv');
// const app = require('./app');

// dotenv.config({ path: './config.env' });

// const  DB = process.env.DATABASE.replace('<PASSWORD>', process.env.DATABASE_PASSWORD);

// mongoose.connect(DB ,{
//     userNewUrlParser: true,
//     useCreateIndex: true,
//     useFindAndModify: false,
// }).then(() =>console.log('DB connection successful!'));
// const port = 3000;

// app.listen(port, () => {
//     console.log(`App running on port ${port}...`);
// });



// const mongoose = require('mongoose');
// const dotenv = require('dotenv');
// const app = require('./app');

// dotenv.config({ path: './config.env' });

// // const DB = process.env.DATABASE.replace('<PASSWORD>', process.env.DATABASE_PASSWORD);
// const DB = process.env.DATABASE;


// mongoose
//     .connect(DB, {
//         useNewUrlParser: true,
//         useUnifiedTopology: true,
//         serverSelectionTimeoutMS: 10000,
//     })
//     .then(() => console.log("✅ DB connection successful!"))
//     .catch((err) => console.error("❌ DB connection error:", err));

// const port = 3000;
// app.listen(port, () => {
//     console.log(`App running on port ${port}...`);
// });

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const app = require('./app');

// Load environment variables
dotenv.config({ path: './config.env' });

// MongoDB connection
// const DB = process.env.DATABASE;

// mongoose
//   .connect(DB, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//     serverSelectionTimeoutMS: 10000, // 10 seconds
//   })

const DB = process.env.DATABASE;
mongoose.connect(DB, { useNewUrlParser: true, useUnifiedTopology: true })

    .then(() => console.log("✅ DB connection successful!"))
    .catch((err) => console.error("❌ DB connection error:", err));

// Use port from .env or default to 3000
const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`App running on port ${port}...`);
});
