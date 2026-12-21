import { Injectable } from '@nestjs/common';
import { Job } from './jobs';

@Injectable()
export class JobsService {
    private readonly jobs: Job[] = [];

    findAll(company?: string): Job[] {
        if (company === undefined) {
            return this.jobs
        }

        return this.jobs.filter(job => job.company === company)
    }
}
