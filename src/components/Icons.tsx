import React from "react";

export function RobuxIcon({
  size = 20,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      style={{ display: "inline-block", flexShrink: 0 }}
    >
      <path d="M15.076 7.296a1.848 1.848 0 011.848 0l6.152 3.552c.572.33.924.94.924 1.6v7.104c0 .66-.352 1.27-.924 1.6l-6.152 3.552c-.572.33-1.276.33-1.848 0l-6.152-3.552a1.847 1.847 0 01-.924-1.6v-7.104c0-.66.352-1.27.924-1.6l6.152-3.552zM12 13v6a1 1 0 001 1h6a1 1 0 001-1v-6a1 1 0 00-1-1h-6a1 1 0 00-1 1z" />
      <path d="M13.856 2.56a4.381 4.381 0 014.288 0l8.712 4.908A4.168 4.168 0 0129 11.092v9.815a4.168 4.168 0 01-2.144 3.625l-8.712 4.907a4.381 4.381 0 01-4.288 0l-8.712-4.907A4.167 4.167 0 013 20.907v-9.815c0-1.495.817-2.876 2.144-3.624l8.712-4.907zm3.307 1.743a2.381 2.381 0 00-2.326 0l-8.71 4.908A2.168 2.168 0 005 11.092v9.815c0 .757.414 1.48 1.126 1.882l8.711 4.908a2.381 2.381 0 002.326 0l8.71-4.908A2.168 2.168 0 0027 20.907v-9.815c0-.756-.414-1.48-1.126-1.881l-8.711-4.908z" />
    </svg>
  );
}

export function RobuxHeaderMark() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 32 32"
      fill="currentColor"
      className="text-gray-900 dark:text-white shrink-0"
    >
      <path d="M13.855 2.56a4.382 4.382 0 014.29 0l8.71 4.908A4.17 4.17 0 0129 11.093v9.814a4.169 4.169 0 01-2.145 3.625l-8.71 4.907-.252.131a4.385 4.385 0 01-3.786 0l-.252-.13-2.837-1.6A2.001 2.001 0 0110 26.099V12a2 2 0 012-2h8a2 2 0 012 2v7a2 2 0 01-2 2h-4a1 1 0 010-2h4v-7h-8v14.098l2.837 1.598a2.382 2.382 0 002.326 0l8.711-4.908A2.168 2.168 0 0027 20.907v-9.814c0-.756-.414-1.48-1.126-1.882l-8.71-4.908a2.383 2.383 0 00-2.327 0L6.126 9.21A2.169 2.169 0 005 11.093v9.814c0 .757.414 1.48 1.126 1.882l.364.205a1.001 1.001 0 01-.981 1.743l-.364-.205A4.169 4.169 0 013 20.907v-9.814a4.16 4.16 0 011.901-3.478l.244-.147 8.71-4.907z" />
    </svg>
  );
}

const VERIFIED_BADGE_SRC =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMiIgaGVpZ2h0PSIxMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDEyIDEyIj48ZyBjbGlwLXBhdGg9InVybCgjYSkiPjxwYXRoIGZpbGw9IiMwNmYiIGQ9Im0yLjUyMyAwIDkuNDc2IDIuNTM5LTIuNTQgOS40NzYtOS40NzUtMi41NHoiLz48cGF0aCBmaWxsPSIjZjdmN2Y4IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Im04LjgwNCAzLjc1LjAwMy4wMDNhLjY2LjY2IDAgMCAxIDAgLjkzMkw1LjA2NCA4LjQyOCAzLjE5MyA2LjU1NmEuNjYuNjYgMCAwIDEgMC0uOTMybC4wMDMtLjAwM2EuNjYuNjYgMCAwIDEgLjkzMiAwbC45MzYuOTM2TDcuODcyIDMuNzVhLjY2LjY2IDAgMCAxIC45MzIgMCIgY2xpcC1ydWxlPSJldmVub2RkIi8+PC9nPjxkZWZzPjxjbGlwUGF0aCBpZD0iYSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMGgxMnYxMkgweiIvPjwvY2xpcFBhdGg+PC9kZWZzPjwvc3ZnPg==";

export function VerifiedBadge({ size = 14 }: { size?: number }) {
  return (
    <img
      src={VERIFIED_BADGE_SRC}
      width={size}
      height={size}
      alt="verified"
      style={{ display: "inline", flexShrink: 0 }}
    />
  );
}

export function PlusBadge({ size = 13 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="#F6A800"
      style={{ flexShrink: 0 }}
    >
      <title>Roblox Plus</title>
      <path d="M13.855 2.56a4.382 4.382 0 014.29 0l8.71 4.908A4.17 4.17 0 0129 11.093v9.814a4.169 4.169 0 01-2.145 3.625l-8.71 4.907-.252.131a4.385 4.385 0 01-3.786 0l-.252-.13-2.837-1.6A2.001 2.001 0 0110 26.099V12a2 2 0 012-2h8a2 2 0 012 2v7a2 2 0 01-2 2h-4a1 1 0 010-2h4v-7h-8v14.098l2.837 1.598a2.382 2.382 0 002.326 0l8.711-4.908A2.168 2.168 0 0027 20.907v-9.814c0-.756-.414-1.48-1.126-1.882l-8.71-4.908a2.383 2.383 0 00-2.327 0L6.126 9.21A2.169 2.169 0 005 11.093v9.814c0 .757.414 1.48 1.126 1.882l.364.205a1.001 1.001 0 01-.981 1.743l-.364-.205A4.169 4.169 0 013 20.907v-9.814a4.16 4.16 0 011.901-3.478l.244-.147 8.71-4.907z" />
    </svg>
  );
}

export function CircleCheckIcon({
  className = "h-12 w-12 text-gray-900 dark:text-white",
}: {
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="24"
        cy="24"
        r="20"
        stroke="currentColor"
        strokeWidth="3.5"
      />
      <path
        d="M17.5 24.5l4.2 4.2 8.8-8.8"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

