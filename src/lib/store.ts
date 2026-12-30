// Simple in-memory store for MVP. Replace with DB later.
export type JobStatus = "pending" | "scheduled" | "in_progress" | "completed" | "cancelled";

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address: string;
}

export interface Job {
  id: string;
  customerId: string;
  service: string;
  description: string;
  status: JobStatus;
  scheduledDate?: string;
  price?: number;
  createdAt: string;
}

let customers: Customer[] = [
  { id: "c1", name: "Jane Smith", phone: "555-0101", address: "123 Main St, New Brunswick, NJ" },
  { id: "c2", name: "Bob Johnson", phone: "555-0102", address: "456 Oak Ave, Rochester, NY" },
];

let jobs: Job[] = [
  {
    id: "j1",
    customerId: "c1",
    service: "Plumbing - Leak Repair",
    description: "Kitchen sink leak",
    status: "scheduled",
    scheduledDate: new Date(Date.now() + 86400000).toISOString().split("T")[0],
    price: 180,
    createdAt: new Date().toISOString(),
  },
  {
    id: "j2",
    customerId: "c2",
    service: "HVAC - AC Tune-up",
    description: "Annual service",
    status: "pending",
    createdAt: new Date().toISOString(),
  },
];

export function getCustomers() {
  return customers;
}

export function getJobs() {
  return jobs.map(j => ({
    ...j,
    customer: customers.find(c => c.id === j.customerId),
  }));
}

export function addJob(job: Omit<Job, "id" | "createdAt">) {
  const newJob: Job = {
    ...job,
    id: `j${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  jobs.push(newJob);
  return newJob;
}

export function updateJobStatus(id: string, status: JobStatus) {
  const job = jobs.find(j => j.id === id);
  if (job) job.status = status;
  return job;
}

export function addCustomer(customer: Omit<Customer, "id">) {
  const newC: Customer = { ...customer, id: `c${Date.now()}` };
  customers.push(newC);
  return newC;
}
