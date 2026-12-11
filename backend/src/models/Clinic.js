import mongoose from 'mongoose';

const clinicSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Clinic name is required'],
      trim: true,
      minlength: 2,
      maxlength: 120
    },
    description: {
      type: String,
      required: [true, 'Clinic description is required'],
      trim: true,
      minlength: 10,
      maxlength: 600
    },
    address: {
      type: String,
      required: [true, 'Clinic address is required'],
      trim: true,
      minlength: 5,
      maxlength: 250
    },
    contactNumber: {
      type: String,
      required: [true, 'Contact number is required'],
      trim: true,
      minlength: 7,
      maxlength: 30
    },
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    averageServiceMinutes: {
      type: Number,
      required: true,
      min: 1,
      max: 180,
      default: 10
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

clinicSchema.index({ isActive: 1, name: 1 });
clinicSchema.index({ ownerId: 1, createdAt: -1 });

clinicSchema.set('toJSON', {
  transform: (_doc, ret) => {
    delete ret.__v;
    return ret;
  }
});

export const Clinic = mongoose.model('Clinic', clinicSchema);
