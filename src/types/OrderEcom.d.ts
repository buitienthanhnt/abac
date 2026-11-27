export type InvoidType = {
  key: string;
  number: number;
  type: "export" | "create" | "cancel" | "return";
  time: string;
  typeStyle?: "ghn" | "spx" | "sp-now" | "vtp";
  description?: string;
}