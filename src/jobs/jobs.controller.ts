import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { JobsService } from './jobs.service';
import type { Job } from './jobs';

// The below line will accept all the requests that start with url/jobs
@Controller('jobs')
export class JobsController {
    constructor(private readonly jobService: JobsService) { }


    @Get()
    // Query based on the company in this case.. it can be optional.
    findAll(@Query("company") company?: string): Job[] {
        // Return the service response
        // Once we get the parameters from the request using the controller, we pass these obtained values to the services and return it's response via the controller itself
        return this.jobService.findAll(company)
    }

    // This :id is a dynamic value
    @Get(":id")
    findOne(@Param('id') id: string): Job {
        return this.jobService.findOne(Number(id))
    }

    @Post()
    // We are ommiting the id so the user dont have to initialze the job's id
    // job contains the body of the req with the required details
    create(@Body() job: Omit<Job, 'id'>): Job {
        return this.jobService.create(job)
    }
}
