import { readFile } from "fs/promises";
import { join } from "path";
import type {
  Certification,
  Contact,
  Education,
  JourneyEvent,
  Profile,
  Project,
  SkillsData,
} from "@/lib/types";

const DATA_DIR = join(process.cwd(), "data");

async function readJson<T>(filename: string): Promise<T> {
  const file = await readFile(join(DATA_DIR, filename), "utf-8");
  return JSON.parse(file) as T;
}

export async function getProfile(): Promise<Profile> {
  // TODO: swap to real GET endpoint when backend is ready
  // const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/profile`);
  // return res.json();
  return readJson<Profile>("profile.json");
}

export async function getSkills(): Promise<SkillsData> {
  // TODO: swap to real GET endpoint when backend is ready
  // const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/skills`);
  // return res.json();
  return readJson<SkillsData>("skills.json");
}

export async function getEducation(): Promise<Education> {
  // TODO: swap to real GET endpoint when backend is ready
  // const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/education`);
  // return res.json();
  return readJson<Education>("education.json");
}

export async function getCertifications(): Promise<Certification[]> {
  // TODO: swap to real GET endpoint when backend is ready
  // const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/certifications`);
  // return res.json();
  return readJson<Certification[]>("certifications.json");
}

export async function getProjects(): Promise<Project[]> {
  // TODO: swap to real GET endpoint when backend is ready
  // const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/projects`);
  // return res.json();
  return readJson<Project[]>("projects.json");
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  // TODO: swap to real GET endpoint when backend is ready
  // const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/projects/${slug}`);
  // if (!res.ok) return null;
  // return res.json();
  const projects = await getProjects();
  return projects.find((p) => p.slug === slug) ?? null;
}

export async function getJourney(): Promise<JourneyEvent[]> {
  // TODO: swap to real GET endpoint when backend is ready
  // const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/journey`);
  // return res.json();
  return readJson<JourneyEvent[]>("journey.json");
}

export async function getContact(): Promise<Contact> {
  // TODO: swap to real GET endpoint when backend is ready
  // const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/contact`);
  // return res.json();
  return readJson<Contact>("contact.json");
}
