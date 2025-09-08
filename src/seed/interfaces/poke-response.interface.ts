export interface PokeResponse {
    count: 1;
    next: string;
    previous: null; 
    results: Results[];
}

export interface Results {
    name: string; 
    url: string;
}