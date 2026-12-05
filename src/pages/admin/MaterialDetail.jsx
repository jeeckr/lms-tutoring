import { useState } from 'react'
import AdminLayout from '@/components/layout/AdminLayout.jsx'
import BackHeader from '@/components/admin/BackHeader.jsx'
import ConfirmModal from '@/components/admin/ConfirmModal.jsx'
import DataTable from '@/components/admin/DataTable.jsx'
import IconAction from '@/components/admin/IconAction.jsx'
import PageHeading from '@/components/admin/PageHeading.jsx'
import RowActions from '@/components/admin/RowActions.jsx'
import SummaryCard, { SummaryPairs, SummaryRow } from '@/components/admin/SummaryCard.jsx'
import UploadModal from '@/components/admin/UploadModal.jsx'
import { MATERIAL_KINDS } from '@/components/admin/materialKinds.js'
import { materialGroupDetail } from '@/data/admin.js'

// Uploads of one class group. kind = "replay" | "notes". Items can be replaced or deleted.
export default function MaterialDetail({ kind }) {
  const config = MATERIAL_KINDS[kind]
  const detail = materialGroupDetail
  const [items, setItems] = useState(detail.items)
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)

  const columns = [
    { header: 'No', render: (_row, i) => i + 1 },
    { header: 'Topic Name', key: 'topic' },
    { header: 'Assign Date', key: 'assignDate' },
    { header: 'Status', key: 'status' },
    { header: 'Upload On', key: 'uploadedOn' },
    {
      header: 'Action',
      render: (row) => (
        <RowActions>
          <IconAction icon="pencil" label="Edit" onClick={() => setEditing(row)} />
          <IconAction icon="trash" label="Delete" onClick={() => setDeleting(row)} />
        </RowActions>
      ),
    },
  ]

  const confirmDelete = () => {
    setItems((prev) => prev.filter((item) => item.id !== deleting.id))
    setDeleting(null)
  }

  return (
    <AdminLayout>
      <PageHeading title="Study Materials">
        <BackHeader to={config.path} title={config.detailTitle} />
      </PageHeading>
      <div className="space-y-10">
        <SummaryCard>
          <SummaryRow icon="user-black" label="Tutor Name">
            {detail.tutor}
          </SummaryRow>
          <SummaryPairs
            items={[
              ['Subject', detail.subject],
              ['Class Group', detail.groupLabel],
            ]}
          />
        </SummaryCard>

        <div className="space-y-5">
          <div>
            <h6 className="text-gray-100 font-[600]">{config.itemsTitle}</h6>
          </div>
          <DataTable columns={columns} rows={items} />
        </div>
      </div>

      <UploadModal
        key={editing?.id}
        open={Boolean(editing)}
        title={config.editTitle}
        accept={config.accept}
        onClose={() => setEditing(null)}
      />
      <ConfirmModal
        open={Boolean(deleting)}
        danger
        title="Delete item"
        message={deleting ? `Delete "${deleting.topic}"? This cannot be undone.` : ''}
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onClose={() => setDeleting(null)}
      />
    </AdminLayout>
  )
}
