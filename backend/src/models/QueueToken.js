import mongoose from 'mongoose';

export const TOKEN_STATUS = Object.freeze({
  WAITING: 'WAITING',
  CALLED: 'CALLED',
  SERVING: 'SERVING',
  COMPLETED: 'COMPLETED',
  SKIPPED: 'SKIPPED',
  CANCELLED: 'CANCELLED'
});

export const ACTIVE_TOKEN_STATUSES = Object.freeze([
  TOKEN_STATUS.WAITING,
  TOKEN_STATUS.CALLED,
  TOKEN_STATUS.SERVING
]);

const queueTokenSchema = new mongoose.Schema(
  {
    clinicId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Clinic',
      required: true
    },
    sessionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'QueueSession',
      required: true
    },
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    tokenNumber: {
      type: Number,
      required: true,
      min: 1
    },
    status: {
      type: String,
      enum: Object.values(TOKEN_STATUS),
      default: TOKEN_STATUS.WAITING
    },
    joinedAt: {
      type: Date,
      default: Date.now
    },
    calledAt: {
      type: Date,
      default: null
    },
    startedAt: {
      type: Date,
      default: null
    },
    completedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: { createdAt: false, updatedAt: true }
  }
);

// Token numbers must be unique within each queue session
queueTokenSchema.index({ sessionId: 1, tokenNumber: 1 }, { unique: true });

// Prevent duplicate active tokens for the same patient in the same queue session
queueTokenSchema.index(
  { sessionId: 1, patientId: 1 },
  {
    unique: true,
    partialFilterExpression: {
      status: { $in: [TOKEN_STATUS.WAITING, TOKEN_STATUS.CALLED, TOKEN_STATUS.SERVING] }
    }
  }
);

queueTokenSchema.index({ sessionId: 1, status: 1, tokenNumber: 1 });
queueTokenSchema.index({ patientId: 1, joinedAt: -1 });

queueTokenSchema.set('toJSON', {
  transform: (_doc, ret) => {
    delete ret.__v;
    return ret;
  }
});

export const QueueToken = mongoose.model('QueueToken', queueTokenSchema);
