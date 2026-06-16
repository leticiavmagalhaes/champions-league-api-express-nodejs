//gerenciador de rotas do express
import { Router } from 'express';
import * as playerController from './controllers/players-controller';
import * as ClubsController from './controllers/clubs-controller';


//cria o gerenciador de rotas 
const router = Router();

router.get('/players', playerController.getPlayer);
router.get("/players/:id", playerController.getPlayerById);
router.post("/players", playerController.postPlayer);
router.delete("/players/:id", playerController.deletePlayer);
router.patch("/players/:id", playerController.updatePlayer);

router.get("/clubs", ClubsController.getClubs);

export default router