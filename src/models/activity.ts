import mongoose, {Schema, Document} from "mongoose";

export interface IActivity extends Document{

    type: string;
    name: string;
    description: string;
    duration: number; //in minutes
    timestamp: Date;
}

const activitySchema:Schema = new Schema<IActivity>({

    type:{
        type:String,
        required:true,
        enum:["meditation","exercise","walking","reading","journaling","therapy"]
    },
      name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    duration: {
      type: Number,
      min: 0,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);
activitySchema.index({userId:1,timestamp:-1});

export const Activity = mongoose.model<IActivity>("Activity",activitySchema);