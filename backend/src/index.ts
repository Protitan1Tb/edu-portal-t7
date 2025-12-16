import "reflect-metadata";
import logger from "jet-logger";

import ENV from "@src/common/constants/ENV";
import server from "./server";
import { AppDataSource } from "./repos/data-source";
import { User } from "./repos/entities/User";

/******************************************************************************
                                Constants
******************************************************************************/

const SERVER_START_MSG =
  "Express server started on port: " + ENV.Port.toString();

/******************************************************************************
                                  Run
******************************************************************************/

const start = async () => {
  try {
    await AppDataSource.initialize();
    logger.info("Data Source has been initialized!");

    // Start the server
    server.listen(ENV.Port, (err) => {
      if (!!err) {
        logger.err(err.message);
      } else {
        logger.info(SERVER_START_MSG);
      }
    });

    setTimeout(async () => {
      const users = await AppDataSource.manager.find(User);
      logger.info(JSON.stringify(users, null, 2));
    }, 3000);
  } catch (error) {
    logger.err(error);
  }
};

start();
