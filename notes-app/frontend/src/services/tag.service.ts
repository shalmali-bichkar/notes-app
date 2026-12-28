import type{Tag, CreateTag, TagResponse, CreateTagResponse} from '../types';

const BASE_URL = `${import.meta.env.VITE_API_URL}/api/tags`;

export const tagService = {
    getAll: async (): Promise<TagResponse> => {
        const response = await fetch(BASE_URL);
        // const data: TagResponse = await response.json();

        // console.log("Fetched tags:", data.tags);

        // console.log(data.notes);
        if(!response.ok){
             throw new Error('Failed to fetch notes');
        }
        return response.json();
    },

    create: async(name: CreateTag): Promise<CreateTagResponse> => {
            const response = await fetch(BASE_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(name)
            });
            if(!response.ok){
                throw new Error('Failed to create tag');
            }
            return response.json();
        },
}