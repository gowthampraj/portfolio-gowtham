export interface ContactLink {
  label: string;
  url: string;
}

export interface ContactProfile {
  location: string;
  email?: string;
  linkedin?: ContactLink;
  github?: ContactLink;
}
