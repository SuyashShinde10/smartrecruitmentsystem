import PlacementDrive from '../models/placementDrive.js';

// Save or update placement drive
export const saveDrive = async (req, res) => {
  try {
    const { driveData } = req.body;

    const updatedDrive = await PlacementDrive.findOneAndUpdate(
      { id: driveData.id },
      driveData,
      { upsert: true, new: true }
    );

    res.status(200).json({ message: 'Drive saved successfully!', data: updatedDrive });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error saving the drive data.' });
  }
};

// Controller to fetch all placement drives
export const getAllDrives = async (req, res) => {
    try {
      const drives = await PlacementDrive.find();
      
      if (!Array.isArray(drives)) {
        return res.status(500).json({ message: "Error: The drives data is not an array." });
      }
  
      res.status(200).json(drives);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error fetching drives.' });
    }
  };
  

 