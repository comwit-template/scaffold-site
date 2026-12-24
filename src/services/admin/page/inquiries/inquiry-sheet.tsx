'use client'

import Link from 'next/link'
import { PhoneIcon, Trash2Icon } from '@comwit/ui/icons'
import { Scaffold } from '@/lib/components/scaffold'
import { Button } from '@/lib/components/ui/button'
import { SegmentedControl } from '@/lib/components/ui/segmented-control'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/lib/components/ui/sheet'
import { inquiryStatuses, siteCopy, type InquiryStatus } from '@/lib/site'
import { useAdminInquiry } from '@/services/admin/state/inquiry'

export function InquirySheet() {
  const inquiry = useAdminInquiry((state) => ({
    opened: state.opened,
    isSaving: state.isSaving,
    actions: state.actions,
  }))
  const item = inquiry.opened
  return (
    <Sheet open={item !== null} onOpenChange={(open) => !open && inquiry.actions.open(null)}>
      <SheetContent
        glassVariant="frosted"
        className="w-full overflow-y-auto max-sm:rounded-none sm:max-w-md"
      >
        {item ? (
          <>
            <SheetHeader>
              <SheetTitle>
                {item.areaSize ? `${item.kind} ${item.areaSize}` : item.kind}
              </SheetTitle>
              <SheetDescription>{item.createdAtLabel}</SheetDescription>
            </SheetHeader>
            <div className="space-y-6 px-4 pb-8">
              <Button asChild size="lg" className="w-full text-title-sm">
                <a href={`tel:${item.phone}`}>
                  <PhoneIcon />
                  {item.phone}
                </a>
              </Button>
              <SegmentedControl<InquiryStatus>
                aria-label="상태 바꾸기"
                value={item.status}
                disabled={inquiry.isSaving}
                onValueChange={(status) => inquiry.actions.setStatus(item.id, status)}
                options={Object.entries(inquiryStatuses).map(([value, label]) => ({
                  label,
                  value: value as InquiryStatus,
                }))}
              />
              {item.building ? (
                <div className="overflow-hidden rounded-card bg-linear-to-b from-sky to-sky-soft px-4 pt-4 pb-3">
                  <Scaffold building={item.building} rule={item.building} className="h-56!" />
                </div>
              ) : null}
              {item.note ? (
                <p className="text-body-sm leading-relaxed">
                  <span className="block text-label text-muted-foreground">
                    {siteCopy.form.note.label}
                  </span>
                  {item.note}
                </p>
              ) : null}
              <dl className="divide-y divide-border border-y border-border text-body-sm">
                {[
                  [siteCopy.build.size, item.buildingLabel],
                  [siteCopy.work.space, item.space],
                  [siteCopy.form.area.label, item.area],
                  [siteCopy.form.date.label, item.dateLabel],
                  [siteCopy.form.period.label, item.period],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
              {item.photos.length ? (
                <div className="grid grid-cols-2 gap-2">
                  {item.photos.map((photo, index) => (
                    <Link key={photo.url} href={photo.url} target="_blank" rel="noopener noreferrer">
                      <img
                        src={photo.thumb ?? photo.url}
                        alt={`현장 사진 ${index + 1}`}
                        width={photo.width}
                        height={photo.height}
                        className="aspect-square w-full rounded-control object-cover"
                      />
                    </Link>
                  ))}
                </div>
              ) : null}
              <Button
                variant="ghost"
                className="text-destructive-strong"
                disabled={inquiry.isSaving}
                onClick={() => inquiry.actions.remove(item.id)}
              >
                <Trash2Icon />
                문의 지우기
              </Button>
            </div>
          </>
        ) : null}
      </SheetContent>
    </Sheet>
  )
}
