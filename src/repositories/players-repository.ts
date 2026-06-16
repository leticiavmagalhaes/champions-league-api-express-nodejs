//modelo de como os dados devem ser retornados
import { PlayerModel } from "../models/player-model";
import { statisticsModel } from "../models/statistics-model";

const database: PlayerModel[] = [
  {
    id: 1,
    name: "Lionel Messi",
    club: "Paris Saint-Germain",
    nationality: "Argentina",
    position: "Forward",
    statistics: {
      Overall: 93,
      Pace: 85,
      Shooting: 94,
      Passing: 91,
      Dribbling: 95,
      Defending: 38,
      Physical: 65,
    },
  },
  {
    id: 2,
    name: "Kylian Mbappé",
    club: "Real Madrid",
    nationality: "France",
    position: "Forward",
    statistics: {
      Overall: 91,
      Pace: 97,
      Shooting: 89,
      Passing: 80,
      Dribbling: 92,
      Defending: 36,
      Physical: 78,
    },
  },
  {
    id: 3,
    name: "Erling Haaland",
    club: "Manchester City",
    nationality: "Norway",
    position: "Striker",
    statistics: {
      Overall: 91,
      Pace: 88,
      Shooting: 94,
      Passing: 65,
      Dribbling: 81,
      Defending: 45,
      Physical: 88,
    },
  },
  {
    id: 4,
    name: "Vinícius Júnior",
    club: "Real Madrid",
    nationality: "Brazil",
    position: "Left Winger",
    statistics: {
      Overall: 89,
      Pace: 95,
      Shooting: 84,
      Passing: 81,
      Dribbling: 91,
      Defending: 29,
      Physical: 69,
    },
  },
  {
    id: 5,
    name: "Jude Bellingham",
    club: "Real Madrid",
    nationality: "England",
    position: "Midfielder",
    statistics: {
      Overall: 90,
      Pace: 80,
      Shooting: 86,
      Passing: 84,
      Dribbling: 88,
      Defending: 78,
      Physical: 83,
    },
  },
  {
    id: 6,
    name: "Kevin De Bruyne",
    club: "Manchester City",
    nationality: "Belgium",
    position: "Midfielder",
    statistics: {
      Overall: 91,
      Pace: 74,
      Shooting: 86,
      Passing: 94,
      Dribbling: 87,
      Defending: 65,
      Physical: 78,
    },
  },
  {
    id: 7,
    name: "Harry Kane",
    club: "Bayern Munich",
    nationality: "England",
    position: "Striker",
    statistics: {
      Overall: 90,
      Pace: 69,
      Shooting: 93,
      Passing: 84,
      Dribbling: 82,
      Defending: 49,
      Physical: 83,
    },
  },
  {
    id: 8,
    name: "Bukayo Saka",
    club: "Arsenal",
    nationality: "England",
    position: "Right Winger",
    statistics: {
      Overall: 88,
      Pace: 89,
      Shooting: 85,
      Passing: 83,
      Dribbling: 89,
      Defending: 62,
      Physical: 74,
    },
  },
  {
    id: 9,
    name: "Mohamed Salah",
    club: "Liverpool",
    nationality: "Egypt",
    position: "Right Winger",
    statistics: {
      Overall: 89,
      Pace: 90,
      Shooting: 88,
      Passing: 81,
      Dribbling: 89,
      Defending: 45,
      Physical: 75,
    },
  },
  {
    id: 10,
    name: "Robert Lewandowski",
    club: "Barcelona",
    nationality: "Poland",
    position: "Striker",
    statistics: {
      Overall: 89,
      Pace: 76,
      Shooting: 91,
      Passing: 79,
      Dribbling: 85,
      Defending: 44,
      Physical: 84,
    },
  },
  {
    id: 11,
    name: "Pedri",
    club: "Barcelona",
    nationality: "Spain",
    position: "Midfielder",
    statistics: {
      Overall: 87,
      Pace: 80,
      Shooting: 76,
      Passing: 88,
      Dribbling: 90,
      Defending: 72,
      Physical: 74,
    },
  },
  {
    id: 12,
    name: "Virgil van Dijk",
    club: "Liverpool",
    nationality: "Netherlands",
    position: "Center Back",
    statistics: {
      Overall: 89,
      Pace: 78,
      Shooting: 60,
      Passing: 71,
      Dribbling: 72,
      Defending: 90,
      Physical: 86,
    },
  },
  {
    id: 13,
    name: "Rodri",
    club: "Manchester City",
    nationality: "Spain",
    position: "Defensive Midfielder",
    statistics: {
      Overall: 90,
      Pace: 66,
      Shooting: 80,
      Passing: 86,
      Dribbling: 82,
      Defending: 87,
      Physical: 85,
    },
  },
  {
    id: 14,
    name: "Lautaro Martínez",
    club: "Inter Milan",
    nationality: "Argentina",
    position: "Striker",
    statistics: {
      Overall: 88,
      Pace: 82,
      Shooting: 88,
      Passing: 75,
      Dribbling: 85,
      Defending: 49,
      Physical: 84,
    },
  },
  {
    id: 15,
    name: "Phil Foden",
    club: "Manchester City",
    nationality: "England",
    position: "Attacking Midfielder",
    statistics: {
      Overall: 88,
      Pace: 86,
      Shooting: 84,
      Passing: 86,
      Dribbling: 91,
      Defending: 56,
      Physical: 63,
    },
  },
];

//uma promise que vai retornar o valor de playermodel
export const findAllPlayers = async (): Promise<PlayerModel[]> => {
  return database;
};

export const findPlayerById = async (
  id: number,
): Promise<PlayerModel | undefined> => {
  return database.find((player) => player.id === id);
};

export function insertPlayer(player: PlayerModel) {
  //para cadastro do jogador
  database.push(player);
}

export const deleteOnePlayer = async (id: number) => {
  const index = database.findIndex((p) => p.id === id);

  //caso o index seja diferente de -1, siginifica que há o id para ser excluído
  if (index !== -1) {
    database.splice(index, 1);
    return true;
  }

  return false;
};

export const findAndModifyPlayer = async (
  id: number,
  statistics: statisticsModel,
): Promise<PlayerModel> => {
  //find player
  const playerIndex = database.findIndex((player) => player.id === id);

  //guarda as estatísiticas no jogador encontrado
  if (playerIndex !== -1) {
    database[playerIndex].statistics = statistics;
  }

  return database[playerIndex];
};
