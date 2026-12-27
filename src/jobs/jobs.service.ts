import { Injectable, NotFoundException } from '@nestjs/common';
import type { Job } from './jobs';
import { CreateJobDto } from './dto/create-job.dto';

// Marks this class as injectable so NestJS can auto-create it and pass it into controllers/services.
@Injectable()
export class JobsService {
    private readonly jobs: Job[] = [];

    private nextId = 1

    findAll(company?: string): Job[] {
        if (company === undefined) {
            return this.jobs
        }

        return this.jobs.filter(job => job.company === company)
    }

    findOne(id: number): Job {
        const job = this.jobs.find(job => job.id === id)
        if (!job) {
            throw new NotFoundException("Job with the id is not found")
        }
        return job
    }

    create({ title, company, description }: CreateJobDto): Job {
        const job = { id: this.nextId++, title, company, description }
        this.jobs.push(job)
        return job
    }
}
