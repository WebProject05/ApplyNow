import { Body, Controller, Get, Param, ParseIntPipe, Post, Query } from '@nestjs/common';
import { JobsService } from './jobs.service';
import type { Job } from './jobs';
import { CreateJobDto } from './dto/create-job.dto';
import { PositiveIdPipe } from './pipes/positive-id.pipe';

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
    // ParseIntPipe is for parsing the id into the form of a string
    @Get(":id")
    findOne(@Param('id', ParseIntPipe, PositiveIdPipe) id: number): Job {
        return this.jobService.findOne(id)
    }

    @Post()
    // We are ommiting the id so the user dont have to initialze the job's id
    // job contains the body of the req with the required details
    create(@Body() createJobDto: CreateJobDto): Job {
        return this.jobService.create(createJobDto)
    }
}
