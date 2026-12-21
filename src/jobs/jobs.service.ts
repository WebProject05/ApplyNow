import { Injectable, NotFoundException } from '@nestjs/common';
import { Job } from './jobs';

// Marks this class as injectable so NestJS can auto-create it and pass it into controllers/services.
@Injectable()
export class JobsService {
    private readonly jobs: Job[] = [
        {
            id: 1,
            title: "Opening for fresher",
            company: "Google",
            description: "For 2028 batch only..."
        },
        {
            id: 2,
            title: "Opening for senior",
            company: "Apple",
            description: "Required experience of 5+ years"
        }
    ];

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
}
