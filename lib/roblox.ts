export interface RobloxUserSummary {
  id: number;
  username: string;
  displayName: string;
  avatarUrl: string | null;
  hasVerifiedBadge: boolean;
  isPremium: boolean;
}

export interface RawRobloxUser {
  id: number;
  name: string;
  displayName: string;
  hasVerifiedBadge?: boolean;
  requestedUsername?: string;
}

export const FEATURED_USERNAMES = [
  "inilamlam",
  "ZKRXRBLX",
  "usergaming_pro",
  "ggez_mz7",
  "muneeb",
  "haz3mn",
];

export const FEATURED_USER_SEED: RobloxUserSummary[] = [
  {
    id: 9719804168,
    username: "Inilamlam",
    displayName: "ZIKRIxRIA",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-F64B4854C3AE50B116ECF1B0C559429E-Png/150/150/AvatarHeadshot/Png/noFilter",
    hasVerifiedBadge: false,
    isPremium: false,
  },
  {
    id: 10708865301,
    username: "ZKRXRBLX",
    displayName: "ZikriGamingPro7",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-86535368198E91961299156C6C6969D6-Png/150/150/AvatarHeadshot/Png/noFilter",
    hasVerifiedBadge: false,
    isPremium: false,
  },
  {
    id: 10639663720,
    username: "Usergaming_pro",
    displayName: "AMD",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-8731BA8930188D54CC37A67E40D4F1B2-Png/150/150/AvatarHeadshot/Png/noFilter",
    hasVerifiedBadge: false,
    isPremium: false,
  },
  {
    id: 11050288296,
    username: "ggez_mz7",
    displayName: "FL0W3R",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-C62856BB7470198EB9A38C878B9AE383-Png/150/150/AvatarHeadshot/Png/noFilter",
    hasVerifiedBadge: false,
    isPremium: false,
  },
  {
    id: 61648063,
    username: "Muneeb",
    displayName: "Muneeb",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-47F788BA4E2BC327535B0B8A3268626C-Png/150/150/AvatarHeadshot/Png/noFilter",
    hasVerifiedBadge: true,
    isPremium: false,
  },
  {
    id: 151848836,
    username: "haz3mn",
    displayName: "hazem",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-03CB651CEB9DA9BAE53C129260FD8735-Png/150/150/AvatarHeadshot/Png/noFilter",
    hasVerifiedBadge: true,
    isPremium: false,
  },
];

let featuredCache: { data: RobloxUserSummary[]; expiresAt: number } | null = null;

export async function fetchAvatarHeadshots(
  userIds: number[]
): Promise<Map<number, string>> {
  const map = new Map<number, string>();
  const uniqueIds = Array.from(
    new Set(userIds.filter((id) => Number.isFinite(id) && id > 0))
  );
  if (uniqueIds.length === 0) return map;

  try {
    const url = `https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds=${uniqueIds.join(",")}&size=150x150&format=Png&isCircular=false`;
    const res = await fetch(url, {
      headers: { Accept: "application/json" },
    });
    if (res.ok) {
      const json = (await res.json()) as {
        data?: Array<{ targetId: number; state: string; imageUrl?: string }>;
      };
      for (const item of json.data ?? []) {
        if (item.imageUrl && item.state === "Completed") {
          map.set(item.targetId, item.imageUrl);
        }
      }
      if (map.size > 0) return map;
    }
  } catch {
    // Fall through to batch endpoint
  }

  try {
    const batchRes = await fetch("https://thumbnails.roblox.com/v1/batch", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(
        uniqueIds.map((id) => ({
          type: "AvatarHeadShot",
          targetId: id,
          size: "150x150",
          format: "Png",
          isCircular: false,
        }))
      ),
    });
    if (batchRes.ok) {
      const json = (await batchRes.json()) as {
        data?: Array<{ targetId: number; state: string; imageUrl?: string }>;
      };
      for (const item of json.data ?? []) {
        if (item.imageUrl && item.state === "Completed") {
          map.set(item.targetId, item.imageUrl);
        }
      }
    }
  } catch {
    // Ignore thumbnail lookup failures
  }

  return map;
}

export async function getFeaturedUsers(): Promise<RobloxUserSummary[]> {
  try {
    if (featuredCache && Date.now() < featuredCache.expiresAt) {
      return featuredCache.data;
    }

    const lookupRes = await fetch("https://users.roblox.com/v1/usernames/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        usernames: FEATURED_USERNAMES,
        excludeBannedUsers: false,
      }),
    });

    if (!lookupRes.ok) {
      return FEATURED_USER_SEED;
    }

    const lookupJson = (await lookupRes.json()) as { data?: RawRobloxUser[] };
    const rawByLower = new Map<string, RawRobloxUser>();
    for (const item of lookupJson.data ?? []) {
      rawByLower.set((item.requestedUsername || item.name).toLowerCase(), item);
      rawByLower.set(item.name.toLowerCase(), item);
    }

    const orderedRaw = FEATURED_USERNAMES.map((uname) =>
      rawByLower.get(uname.toLowerCase())
    ).filter((u): u is RawRobloxUser => Boolean(u));

    const ids = orderedRaw.map((u) => u.id);
    const avatarMap = await fetchAvatarHeadshots(ids);

    const seedById = new Map(FEATURED_USER_SEED.map((u) => [u.id, u]));
    const users: RobloxUserSummary[] =
      orderedRaw.length > 0
        ? orderedRaw.map((u) => ({
            id: u.id,
            username: u.name,
            displayName: u.displayName || u.name,
            avatarUrl:
              avatarMap.get(u.id) ?? seedById.get(u.id)?.avatarUrl ?? null,
            hasVerifiedBadge: Boolean(u.hasVerifiedBadge),
            isPremium: false,
          }))
        : FEATURED_USER_SEED;

    featuredCache = {
      data: users,
      expiresAt: Date.now() + 5 * 60 * 1000,
    };
    return users;
  } catch {
    return FEATURED_USER_SEED;
  }
}

export async function searchRobloxUsers(
  rawQuery: string
): Promise<RobloxUserSummary[]> {
  const username = rawQuery.trim().replace(/^@+/, "");
  if (!username) return [];

  try {
    const [exactSettled, searchSettled] = await Promise.allSettled([
      fetch("https://users.roblox.com/v1/usernames/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          usernames: [username],
          excludeBannedUsers: false,
        }),
      }),
      fetch(
        `https://users.roblox.com/v1/users/search?keyword=${encodeURIComponent(username)}&limit=10`,
        { headers: { Accept: "application/json" } }
      ),
    ]);

    const mergedById = new Map<number, RawRobloxUser>();

    if (exactSettled.status === "fulfilled" && exactSettled.value.ok) {
      const exactJson = (await exactSettled.value.json()) as {
        data?: RawRobloxUser[];
      };
      for (const u of exactJson.data ?? []) {
        mergedById.set(u.id, u);
      }
    }

    if (searchSettled.status === "fulfilled" && searchSettled.value.ok) {
      const searchJson = (await searchSettled.value.json()) as {
        data?: RawRobloxUser[];
      };
      for (const u of searchJson.data ?? []) {
        if (!mergedById.has(u.id)) {
          mergedById.set(u.id, u);
        }
      }
    }

    const rawUsers = Array.from(mergedById.values());
    const ids = rawUsers.map((u) => u.id);
    const avatarMap = await fetchAvatarHeadshots(ids);

    return rawUsers.map((u) => ({
      id: u.id,
      username: u.name,
      displayName: u.displayName || u.name,
      avatarUrl: avatarMap.get(u.id) ?? null,
      hasVerifiedBadge: Boolean(u.hasVerifiedBadge),
      isPremium: false,
    }));
  } catch {
    return [];
  }
}

export async function getRobloxUserByUsername(
  rawUsername: string
): Promise<
  | { ok: true; user: RobloxUserSummary }
  | { ok: false; status: number; error: string }
> {
  const username = rawUsername.trim().replace(/^@+/, "");
  if (!username) {
    return { ok: false, status: 404, error: "User not found" };
  }

  try {
    const lookupRes = await fetch("https://users.roblox.com/v1/usernames/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        usernames: [username],
        excludeBannedUsers: false,
      }),
    });

    if (!lookupRes.ok) {
      return { ok: false, status: 404, error: "User not found" };
    }

    const lookupJson = (await lookupRes.json()) as {
      data?: RawRobloxUser[];
    };

    const user = lookupJson.data?.[0];
    if (!user) {
      return { ok: false, status: 404, error: "User not found" };
    }

    const avatarMap = await fetchAvatarHeadshots([user.id]);
    return {
      ok: true,
      user: {
        id: user.id,
        username: user.name,
        displayName: user.displayName || user.name,
        avatarUrl: avatarMap.get(user.id) ?? null,
        hasVerifiedBadge: Boolean(user.hasVerifiedBadge),
        isPremium: false,
      },
    };
  } catch {
    return { ok: false, status: 502, error: "Could not reach Roblox" };
  }
}

export async function getRobloxUserJoinedYear(
  id: string
): Promise<number | null> {
  try {
    const userRes = await fetch(`https://users.roblox.com/v1/users/${id}`);
    if (!userRes.ok) return null;
    const userJson = (await userRes.json()) as { created?: string };
    const joinedYear = userJson.created
      ? new Date(userJson.created).getFullYear()
      : null;
    return joinedYear !== null && Number.isFinite(joinedYear)
      ? joinedYear
      : null;
  } catch {
    return null;
  }
}
