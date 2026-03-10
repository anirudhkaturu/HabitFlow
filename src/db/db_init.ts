import mongoose, { connect } from "mongoose";

export const connectDb = (connect_string: string): Promise<mongoose.Mongoose> => {
  return mongoose.connect(connect_string);
};
