import { AssetPath } from "../services/AssetPath";
import { Formatter } from "../utils/Formatter";
import type { IconName } from "./IconName";

export interface Locality {
  city: string;
  state: string;
}

export interface ContactDetails {
  email: string;
  linkedin: string;
  instagram: string;
  resume: string;
}

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href: string;
  icon: IconName;
  external: boolean;
}

export interface ProfileInit {
  firstName: string;
  lastName: string;
  role: string;
  school: string;
  schoolShort: string;
  department: string;
  college: string;
  degree: string;
  degreeShort: string;
  enrolled: string;
  campus: Locality;
  hometown: Locality;
  tagline: string;
  intro: string;
  bio: string[];
  portrait: string;
  contact: ContactDetails;
}

export class Profile {
  readonly firstName: string;
  readonly lastName: string;
  readonly role: string;
  readonly school: string;
  readonly schoolShort: string;
  readonly department: string;
  readonly college: string;
  readonly degree: string;
  readonly degreeShort: string;
  readonly enrolled: string;
  readonly campus: Locality;
  readonly hometown: Locality;
  readonly tagline: string;
  readonly intro: string;
  readonly bio: string[];
  private readonly portraitFile: string;
  private readonly contact: ContactDetails;

  constructor(init: ProfileInit) {
    this.firstName = init.firstName;
    this.lastName = init.lastName;
    this.role = init.role;
    this.school = init.school;
    this.schoolShort = init.schoolShort;
    this.department = init.department;
    this.college = init.college;
    this.degree = init.degree;
    this.degreeShort = init.degreeShort;
    this.enrolled = init.enrolled;
    this.campus = init.campus;
    this.hometown = init.hometown;
    this.tagline = init.tagline;
    this.intro = init.intro;
    this.bio = init.bio;
    this.portraitFile = init.portrait;
    this.contact = init.contact;
  }

  get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }

  get initials(): string {
    return `${this.firstName.charAt(0)}${this.lastName.charAt(0)}`;
  }

  get campusLabel(): string {
    return `${this.campus.city}, ${this.campus.state}`;
  }

  get hometownLabel(): string {
    return `${this.hometown.city}, ${this.hometown.state}`;
  }

  get portrait(): string | null {
    return this.portraitFile ? AssetPath.image(this.portraitFile) : null;
  }

  get email(): string | null {
    return this.contact.email || null;
  }

  get channels(): ContactChannel[] {
    const channels: ContactChannel[] = [];
    const { email, linkedin, instagram, resume } = this.contact;
    if (email) {
      channels.push({ id: "email", label: "Email", value: email, href: `mailto:${email}`, icon: "mail", external: false });
    }
    if (linkedin) {
      channels.push({ id: "linkedin", label: "LinkedIn", value: Formatter.prettyUrl(linkedin), href: linkedin, icon: "linkedin", external: true });
    }
    if (instagram) {
      channels.push({ id: "instagram", label: "Instagram", value: Formatter.prettyUrl(instagram), href: instagram, icon: "instagram", external: true });
    }
    if (resume) {
      channels.push({ id: "resume", label: "Résumé", value: "Download PDF", href: AssetPath.file(resume), icon: "file", external: true });
    }
    return channels;
  }
}
