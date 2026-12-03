import Link from "next/link"
import { DotIcon } from "lucide-react"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import React from "react"


export type BreadCrumbLink = {
  id: number
  title: string
  href:string
}

export type BreadCrumbLinksProps = {
  breadCrumbLinkList: BreadCrumbLink[]
}

export function BreadCrumbLinks({
  breadCrumbLinkList,
}: BreadCrumbLinksProps) {
  return (
    <Breadcrumb>
      <BreadcrumbList className="flex flex-wrap items-center gap-2 text-sm">
        {breadCrumbLinkList.map((link, index) => {
          const isLast = index === breadCrumbLinkList.length - 1;

          return (
            <React.Fragment key={link.id}>
              <BreadcrumbItem>
                <BreadcrumbLink
                  render={<Link href={link.href}>{link.title}</Link>}
                  className={`transition-colors ${
                    isLast
                      ? "font-medium text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                />
              </BreadcrumbItem>

              {!isLast && <BreadcrumbSeparator />}
            </React.Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
