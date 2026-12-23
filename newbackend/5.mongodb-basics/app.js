const mongoose = require("mongoose");
// to connect mongodb atlas
mongoose
  .connect(
    "mongodb+srv://Ibrajchetry:practiceMongodb2026@cluster0.5urgvcx.mongodb.net/"
  )
  .then(() => console.log("database connected successfully"))
  .catch((e) => console.log(e));

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
  isActive: Boolean,
  tags: [String],
  createdAt: { type: Date, default: Date.now },
});

//create user model
const User = mongoose.model("User", userSchema);

async function runQueryExamples() {
  try {
    //create a new document

    // const newUser = await User.create({
    //   name: "John Doe",
    //   email: "JohnDoe@gmail.com",
    //   age: "75",
    //   isActive: false,
    //   tags: ["developer"],
    // });

    // second method

    const newUser = new User({
      name: "sangam Mukherjee",
      email: "samgam@gmail.com",
      age: "40",
      isActive: true,
      tags: ["developer", "designer", "manager"],
    });
    await newUser.save();
    // console.log("Created new user", newUser);

  //  // To get all user
    const allUsers = await User.find({});
    nsole.log(allUsers);

  //   //PARTICULAR USER
    const getUserOfActiveFalse = await User.find({ isActive: false });
  console.log(getUserOfActiveFalse);

  //   // FIND FIRST DOCUMENT THAT MATCH 
     const getJohnDoeUser = await User.findOne({ name: "John Doe" });
    console.log(getJohnDoeUser);

  //   //Get data by ID 
    const getLastCreatedUserByUserId = await User.findById(newUser._id);
    console.log(getLastCreatedUserByUserId, "getLastCreatedUserByUserId");

    // to get data but selective
    const selectedFields = await User.find().select("name email -_id");
    console.log(selectedFields);

    //this mean to limited user here skip 1 is written so first user is skip
    const limitedUsers = await User.find().limit(5).skip(1);
    console.log(limitedUsers);

    // sorting the user on basic of age 
    const sortedUsers = await User.find().sort({ age: 1 });
    console.log(sortedUsers);

    // this is use to count document on basic of some rule(Here if count if isActive is true)
    const countDocuments = await User.countDocuments({ isActive: true });
     console.log(countDocuments);
     
    // delete the user
     const deletedUser = await User.findByIdAndDelete(newUser._id);
     console.log("deleted user ->", deletedUser);
     
    // update the user
    const updateUser = await User.findByIdAndUpdate(
      newUser._id,
      {
        $set: { age: 100 },
        $push: { tags: "updated" },
      },
      { new: true }
    );
    console.log("updated user", updateUser);
  } catch (e) {
    console.log("Error ->", e);
  } finally {

    // this is use to close connection
    await mongoose.connection.close();
  }
}

runQueryExamples();