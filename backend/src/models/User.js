import mongoose from 'mongoose';

export const USER_ROLES = Object.freeze({
  PATIENT: 'PATIENT',
  CLINIC_OWNER: 'CLINIC_OWNER'
});

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: 2,
      maxlength: 100
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true
    },
    googleId: {
      type: String,
      required: [true, 'Google subject ID is required'],
      unique: true,
      trim: true
    },
    profileImage: {
      type: String,
      default: '',
      trim: true
    },
    role: {
      type: String,
      enum: Object.values(USER_ROLES),
      required: [true, 'User role is required']
    }
  },
  {
    timestamps: true
  }
);

userSchema.set('toJSON', {
  transform: (_doc, ret) => {
    delete ret.__v;
    return ret;
  }
});

export const User = mongoose.model('User', userSchema);
