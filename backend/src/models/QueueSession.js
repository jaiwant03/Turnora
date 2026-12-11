import mongoose from 'mongoose';

export const QUEUE_STATUS = Object.freeze({
  OPEN: 'OPEN',
  PAUSED: 'PAUSED',
  CLOSED: 'CLOSED'
});

const queueSessionSchema = new mongoose.Schema(
  {
    clinicId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Clinic',
      required: true
    },
    sessionDate: {
      type: String,
      required: true,
      match: /^\d{4}-\d{2}-\d{2}$/
    },
    status: {
      type: String,
      enum: Object.values(QUEUE_STATUS),
      default: QUEUE_STATUS.OPEN
    },
    nextTokenNumber: {
      type: Number,
      default: 1,
      min: 1
    },
    currentServingTokenId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'QueueToken',
      default: null
    }
  },
  {
    timestamps: true
  }
);

// Prevent more than one active (OPEN or PAUSED) session per clinic at a time
queueSessionSchema.index(
  { clinicId: 1 },
  {
    unique: true,
    partialFilterExpression: { status: { $in: [QUEUE_STATUS.OPEN, QUEUE_STATUS.PAUSED] } }
  }
);

queueSessionSchema.index({ clinicId: 1, sessionDate: -1, createdAt: -1 });

queueSessionSchema.set('toJSON', {
  transform: (_doc, ret) => {
    delete ret.__v;
    return ret;
  }
});

export const QueueSession = mongoose.model('QueueSession', queueSessionSchema);
