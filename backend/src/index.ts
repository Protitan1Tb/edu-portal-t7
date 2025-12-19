import 'reflect-metadata';
import logger from 'jet-logger';

import ENV from '@src/common/constants/ENV';
import server from './server';
import { AppDataSource, courseRepo, userRepo } from './repos/data-source';
import { IsNull } from 'typeorm';

/******************************************************************************
                                Constants
******************************************************************************/

const SERVER_START_MSG = 'Express server started on port: ' + ENV.Port.toString();

/******************************************************************************
                                  Run
******************************************************************************/

const start = async () => {
  try {
    await AppDataSource.initialize();
    logger.info('Data Source has been initialized!');

    // Start the server
    server.listen(ENV.Port, (err) => {
      if (!!err) {
        logger.err(err.message);
      } else {
        logger.info(SERVER_START_MSG);
      }
    });

    // setTimeout(async () => {
    //   const course = await courseRepo.find({
    //     where: {
    //       parentCourse: IsNull(),
    //     },
    //     relations: {
    //       parentCourse: true,
    //       childCourses: true,
    //     },
    //     select: {
    //       code: true,
    //       title: true,
    //     },
    //   });
    //   logger.info(JSON.stringify(course, null, 2));
    // }, 3000);
  } catch (error) {
    logger.err(error);
  }
};

start();
