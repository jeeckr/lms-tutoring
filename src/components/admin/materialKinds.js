// Replay videos and notes share the same screens; these settings drive the differences.
export const MATERIAL_KINDS = {
  replay: {
    path: '/admin/study-materials/replay-video',
    listTitle: 'Replay Video Lists',
    unit: 'Replays',
    uploadColumn: 'Total Replay Upload',
    countKey: 'replayCount',
    detailTitle: 'View Replay Video',
    itemsTitle: 'Replay List',
    editTitle: 'Replace replay video',
    accept: { 'video/*': [] },
  },
  notes: {
    path: '/admin/study-materials/notes',
    listTitle: 'Notes & Materials Lists',
    unit: 'Notes & Materials',
    uploadColumn: 'Total Notes & Materials Upload',
    countKey: 'notesCount',
    detailTitle: 'View Notes & Materials',
    itemsTitle: 'Notes & Materials List',
    editTitle: 'Replace notes & materials',
    accept: { 'application/pdf': [], 'image/*': [] },
  },
}
