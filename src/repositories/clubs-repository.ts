import { ClubModel } from "../models/clubs-model";
import fs from "fs/promises";

const database = [
    {
      id: 1,
      name: "Real Madrid",
    },
  ];

export const findAllClubs = async(): Promise<ClubModel[]> => {
    const data = await fs.readFile("./src/data/clubs.json", "utf-8");
    //converte o que vem do data para json
    const clubs: ClubModel[] = JSON.parse(data) ;
  return clubs;
};
