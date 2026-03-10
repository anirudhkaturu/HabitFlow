import { Schema, model, type InferSchemaType } from "mongoose";
import bcrypt from "bcryptjs";
import { type IUser } from "../../shared/types/user.js";

// Instance methods stay in the model file
interface IUserMethods {
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const userSchema = new Schema<IUser, {}, IUserMethods>(
  {
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email format"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 8,
      select: false,
    },
    timezone: {
      type: String,
      required: true,
      default: "UTC",
      validate: {
        validator: (tz: string): boolean => {
          try {
            Intl.DateTimeFormat(undefined, { timeZone: tz });
            return true;
          } catch (e) {
            return false;
          }
        },
        message: (props: { value: string }) =>
          `${props.value} is not a valid IANA timezone`,
      },
    },
  },
  { timestamps: true },
);

// Hashing logic... (stays the same)
userSchema.pre("save", async function (this: any) {
  if (!this.isModified("password")) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.comparePassword = async function (
  this: any,
  candidatePassword: string,
) {
  return bcrypt.compare(candidatePassword, this.password);
};

export type User = InferSchemaType<typeof userSchema>;
export const UserModel = model<IUser, any>("User", userSchema);
