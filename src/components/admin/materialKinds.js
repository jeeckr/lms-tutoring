// Replay videos and notes share the same screens; these settings drive the differences.
export const MATERIAL_KINDS = {
  replay: {
    path: '/admin/study-materials/replay-video',
    listTitle: 'Replay Video Lists',
    countLabel: '1,234  Replay',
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
    countLabel: '1,234 Notes & Materials',
    uploadColumn: 'Total Notes & Materials Upload',
    countKey: 'notesCount',
    detailTitle: 'View Notes & Materials',
    itemsTitle: 'Notes & Materials List',
    editTitle: 'Replace notes & materials',
    accept: { 'application/pdf': [], 'image/*': [] },
  },
}
