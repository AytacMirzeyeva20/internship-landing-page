export interface Application{
id:number;
name:string;
email:string;
position:string;
status: "pending" | "approved" | "rejected";
createdAt:string;
}