export type Tag = {
    id: string;
    name: string;
};

export type Note = {
  id: string;
  title:string;
  description:string;
  content: string
  tags: Tag[],
};

export type CreateDbNote = {
  title:string;
  description:string;
  content: string
  tags: Tag[],
};


export type NotesResponse = {
    success: boolean;
    notes: Note[];
}

export type CreateUpdateNotesResponse = {
    success: boolean;
    note: Note;
}

export type updateDbNote = {
  id:string,
  content: string
}

export type DeleteNoteResponse = {
  success: boolean
}

export type deleteDbNote = {
  id: string
}

export type TagResponse = {
  tags: Tag[]
}
export type AddNoteTagResponse = {
  success:true
  tag: Tag
}
export type DeleteNoteTagResponse = {
  success:true
}
export type CreateTagResponse = {
  success:boolean
  tag: Tag
}
export type CreateTag = {
  name: string;
}
export type AddAndDeleteNoteTagResponse = {
  success:true,
  data: {
      addedTags: Tag[],
      removedTags: Tag[]
  }
}