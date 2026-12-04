import type{Note} from '../types';

const BASE_URL = '${import.meta.env.VITE_API_URL/api/notes';

export const noteService = {
    getAll: async (): Promise<Note[]> => {
        const response = await fetch(BASE_URL);
        if(!response.ok){
             throw new Error('Failed to fetch notes');
        }
        return response.json();
    }
}