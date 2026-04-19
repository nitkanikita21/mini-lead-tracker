"use client";

import { getComments } from "@/lib/api/comments.api";
import CreateCommentForm from "../comments/create-form";
import { useEffect, useState } from "react";
import { LeadComment } from "@/types";
import { Spinner } from "../ui/spinner";

export function CommentsSection(props: { leadId: string }) {
  const [comments, setComments] = useState<LeadComment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  function fetch() {
    getComments(props.leadId)
      .then(setComments)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    fetch();
  }, []);

  if (loading)
    return (
      <div className="flex flex-1 flex-row items-center justify-center gap-2 w-full">
        <Spinner /> Loading...
      </div>
    );

  if (error)
    return (
      <div className="flex flex-1 flex-row items-center justify-center gap-2 w-full">
        Error: {error}
      </div>
    );

  return (
    <>
      <CreateCommentForm leadId={props.leadId} onSubmit={fetch} />
      {comments.length === 0 ? (
        <p className="text-muted-foreground text-sm">No comments yet.</p>
      ) : (
        <div className="flex flex-col gap-2">
          {comments.map((comment: any) => (
            <div
              key={comment.id}
              className="flex flex-col gap-1 p-3 rounded-lg bg-muted/50"
            >
              <p className="text-sm whitespace-pre-wrap">{comment.text}</p>
              <span className="text-xs text-muted-foreground">
                {new Date(comment.createdAt).toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
