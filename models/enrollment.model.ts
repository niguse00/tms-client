import { Temporal } from "@js-temporal/polyfill";

export interface EnrollmentrRecord {
    readonly studentId: string;
    readonly courseCode: string;
    enrolledAt: Temporal.Instant;
}

export type EnrollmentStatus = 
| {
    status:"PENDING";
    requestedAt: Temporal.Instant;
    studentId: string;
    courseId: string;
}

| {status:"APPROVED"; approvedBy:string; approvedAt:Temporal.Instant}
| {status: "ACTIVE"; startDate: Temporal.PlainDate; currentGrade?:number}
| {status: "COMPLETED"; finalGrade: number; completedAt: Temporal.Instant}
| {status: "DROPPED"; reason: string; droppedAt: Temporal.Instant};

export function describeEnrollment(enrollmet: EnrollmentStatus): string {
    switch(enrollmet.status) {
       case "PENDING":
        return `Awaiting approval since ${enrollmet.requestedAt}`;
       case "APPROVED":
        return `Approved by ${enrollmet.approvedBy}`;
       case "ACTIVE":
        return enrollmet.currentGrade !== undefined ?
        `In progress grade so far:${enrollmet.currentGrade}`
        : `In progress not yet grded`;
       case "COMPLETED":
        return `Finshed with ${enrollmet.finalGrade}`;
       case "DROPPED":
        return `Dropped: ${enrollmet.reason}`;
       default: {
        const _check: never = enrollmet;
        throw new Error(`Unhandled status: ${JSON.stringify(_check)}`)
       }
        

    }
}