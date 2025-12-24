
export interface ServiceInfo {
  id: string;
  title: string;
  description: string;
  benefit: string;
  icon: string;
  features: string[];
  packages?: PackageInfo[];
}

export interface PackageInfo {
  name: string;
  price: string;
  turnaround: string;
  revisions: string;
  features: string[];
  recommended?: boolean;
}

export interface PortfolioCategory {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
}

export interface PortfolioItem {
  id: string;
  categoryId: string;
  beforeUrl: string;
  afterUrl: string;
  title: string;
}
