import { Controller, Get, Query } from '@nestjs/common';
import { JobsService } from './jobs.service';
import { Job } from './jobs';

@Controller('jobs')
export class JobsController {
    constructor(private readonly jobService: JobsService){}

    @Get()
    findAll(@Query("company") company?: string): Job[] {
        // Return the service response
        return this.jobService.findAll(company)
    }
}
