export interface Exhibition {
  id: string;
  location: string;
  date: string;
  slug: string;
  title: string;
  description: string;
  images: {
    mobile: string;
    tablet_port: string;
    tablet_land: string;
    desktop: string;
  };
  gates_open: string;
  first_exhibition: string;
  last_exhibition: string;
  no_of_exhibition: string;
  exhibition_type: string;
  web_sale_start: {
    date: string;
    timezone_type: number;
    timezone: string;
  };
}

export interface AuthResponse {
  token: string;
  expiresIn: number;
  tokenType: string;
}

export interface ExhibitionResponse {
  data: Exhibition[];
}
