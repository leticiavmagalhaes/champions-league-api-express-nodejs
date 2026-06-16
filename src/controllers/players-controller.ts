import { Request, Response } from "express";
import * as service from "../services/players-service";
import { statisticsModel } from "../models/statistics-model";

export const getPlayer = async (req: Request, res: Response) => {
  const httpResponse = await service.getPlayerService();
  res.status(httpResponse.statusCode).json(httpResponse.body);
};

// receber a requisição HTTP, extrair o parâmetro id da URL e encaminhá-lo para a camada de serviço que realizará a busca
export const getPlayerById = async (req: Request, res: Response) => {
  //os dados que veem do request por padrão estão como string, então passamos eles para número
  const id = Number(req.params.id);
  const httpResponse = await service.getPlayerByIdService(id);
  res.status(httpResponse.statusCode).json(httpResponse.body);

}

//MÉTODO POST
export const postPlayer = async(req: Request, res: Response) => {

  const bodyValue = req.body;
  const httpResponse = await service.createPlayerService(bodyValue)

  //para caso houver conteúdo
  if (httpResponse){
    res.status(httpResponse.statusCode).json(httpResponse.body);
  }
};

export const deletePlayer = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const httpResponse = await service.deletePlayerService(id);

    res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const updatePlayer = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const bodyValue: statisticsModel = req.body;
    const httpResponse = await service.updatePlayerService(id, bodyValue);
    res.status(httpResponse.statusCode).json(httpResponse.body);
};

