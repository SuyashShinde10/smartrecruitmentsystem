import volunteerModel from "../models/volunteerModel.js";
import { hashPassword } from "../helpers/authHelper.js";

// Register volunteer
export const registerVolunteer = async (req, res) => {

  

  try {

    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).send({ success: false, message: "All fields are required" });
    }

    const existingVolunteer = await volunteerModel.findOne({ email: email.toLowerCase() });
    if (existingVolunteer) {
      return res.status(400).send({ success: false, message: "Volunteer already registered" });
    }

    const hashedPassword = await hashPassword(password);

    const volunteer = new volunteerModel({
      name,
      email: email.toLowerCase(),
      phone,
      password: hashedPassword,
      role: 3,
    });

    await volunteer.save();
    res.status(201).send({ success: true, message: "Volunteer registered", volunteer });
  } catch (error) {
    res.status(500).send({ success: false, message: "Registration error", error: error.message });
  }
};





// ✅ Get all volunteers
export const getAllVolunteers = async (req, res) => {
  try {
    const volunteers = await volunteerModel.find({}, "name email phone status");
    res.status(200).send({ success: true, volunteers });
  } catch (error) {
    res.status(500).send({ success: false, message: "Error fetching volunteers", error: error.message });
  }
};

// ✅ Get logged-in volunteer profile
export const getVolunteerProfile = async (req, res) => {
  try {
    const volunteer = await volunteerModel.findOne({ email: req.user.email }).select("-password");
    if (!volunteer) {
      return res.status(404).json({ success: false, message: "Volunteer not found" });
    }
    res.status(200).json({ success: true, volunteer });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching profile", error: error.message });
  }
};

// ✅ Update volunteer profile
export const updateVolunteerProfile = async (req, res) => {
  try {
    const { name, phone } = req.body;
    const updatedVolunteer = await volunteerModel
      .findOneAndUpdate(
        { email: req.user.email },
        { name, phone },
        { new: true }
      )
      .select("-password");

    res.status(200).json({ success: true, volunteer: updatedVolunteer });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error updating profile", error: error.message });
  }
};


// ✅ Update volunteer status (Approved / Cancelled)
// Controller function to update the volunteer status


export const updateVolunteerStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    console.log(`Received request to update volunteer with ID: ${id}, new status: ${status}`);

    const volunteer = await volunteerModel.findById(id);


    if (!volunteer) {
      return res.status(404).json({ message: 'Volunteer not found' });
    }

    console.log("Volunteer found:", volunteer);

    // Prevent status change if already 'Approved'
    if (volunteer.status === 'Approved' && status === 'Approved') {
      return res.status(400).json({ message: 'This volunteer is already approved.' });
    }

    volunteer.status = status;
    await volunteer.save();

    res.status(200).json({ message: 'Volunteer status updated successfully' });
  } catch (err) {
    // Log the full error for debugging
    console.error('Error updating volunteer status:', err);
    res.status(500).json({ message: 'Internal server error', error: err.message });
  }
};
//volcontr