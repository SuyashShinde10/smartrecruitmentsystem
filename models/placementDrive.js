import mongoose from 'mongoose';

// Define the schema for the PlacementDrive model
const PlacementDriveSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  companyName: { type: String, required: true },
  jobTitle: { type: String },
  package: { type: String },
  postedOn: { type: Date },
  selectedStudents: [
    {
      id: { type: String, required: true },
      name: { type: String, required: true },
      email: { type: String, required: true },
      branch: { type: String, required: true },
      prNo: { type: String, required: true },
    }
  ]
},
{
  timestamps: true }// This will automatically add createdAt and updatedAt fields
);

// Create the model
const PlacementDrive = mongoose.model('PlacementDrive', PlacementDriveSchema);

export default PlacementDrive;
