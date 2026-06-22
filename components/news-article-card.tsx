'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Calendar, User } from 'lucide-react'

interface NewsArticle {
  id: number
  title: string
  content: string
  excerpt: string
  image: string | null
  author: string
  category: string
  createdAt: string | Date
}

export function NewsArticleCard({ article }: { article: NewsArticle }) {
  const [open, setOpen] = useState(false)
  const dateLabel = new Date(article.createdAt).toLocaleDateString()

  return (
    <>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow">
        {article.image && (
          <div className="relative h-48">
            <Image src={article.image} alt={article.title} fill className="object-cover" />
            <Badge className="absolute top-2 right-2 bg-secondary text-secondary-foreground">
              {article.category}
            </Badge>
          </div>
        )}
        <CardContent className="p-6">
          <h3 className="font-semibold text-lg text-foreground mb-2 line-clamp-2">{article.title}</h3>
          <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{article.excerpt}</p>

          <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
            <div className="flex items-center gap-1">
              <User className="h-3 w-3" />
              <span>{article.author}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>{dateLabel}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="w-full py-2 border border-primary text-primary rounded-md hover:bg-primary hover:text-primary-foreground transition-colors text-sm font-medium"
          >
            Read More
          </button>
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <Badge variant="secondary" className="w-fit mb-2">
              {article.category}
            </Badge>
            <DialogTitle className="text-2xl text-balance">{article.title}</DialogTitle>
            <DialogDescription className="flex flex-wrap items-center gap-4 pt-1">
              <span className="flex items-center gap-1">
                <User className="h-3 w-3" />
                {article.author}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {dateLabel}
              </span>
            </DialogDescription>
          </DialogHeader>

          {article.image && (
            <div className="relative h-64 w-full rounded-lg overflow-hidden">
              <Image src={article.image} alt={article.title} fill className="object-cover" />
            </div>
          )}

          <div className="whitespace-pre-line text-sm text-foreground leading-relaxed">
            {article.content}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
