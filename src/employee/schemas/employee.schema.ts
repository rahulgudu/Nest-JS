import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Mongoose, Schema as MongooseSchema } from 'mongoose';
import { Profile } from "./profile.schema.js";

@Schema()
export class Employee extends Document {
    @Prop()
    name: string;

    @Prop({type: MongooseSchema.Types.ObjectId, ref: "Profile"})
    profile: Profile


}

export const EmployeeSchema = SchemaFactory.createForClass(Employee);