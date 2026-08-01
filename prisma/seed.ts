import { prisma } from "../lib/prisma"
import { ensureThreadsNotEmpty } from "../lib/thread-db"

async function main() {
  await ensureThreadsNotEmpty()

  // Demo pricing plans (admin can manage later via the API).
  const plans = [
    {
      id: "plan-free",
      name: "Free",
      tagline: "Try Paraogle",
      priceMonthly: 0,
      features: [
        "Basic chat & prompt library",
        "Community access",
        "Limited daily usage (demo)",
      ],
    },
    {
      id: "plan-pro",
      name: "Pro",
      tagline: "For serious makers",
      priceMonthly: 19,
      features: [
        "Faster replies (demo)",
        "Unlimited prompt usage (demo)",
        "Priority feedback loop",
      ],
    },
    {
      id: "plan-team",
      name: "Team",
      tagline: "For small teams",
      priceMonthly: 49,
      features: [
        "Shared workspace (demo)",
        "Admin-managed plans (backend)",
        "Advanced prompt workflows (dummy)",
      ],
    },
  ] as const

  for (const p of plans) {
    await prisma.plan.upsert({
      where: { id: p.id },
      update: {
        name: p.name,
        tagline: p.tagline,
        priceMonthly: p.priceMonthly,
        features: p.features,
      },
      create: {
        id: p.id,
        name: p.name,
        tagline: p.tagline,
        priceMonthly: p.priceMonthly,
        features: p.features,
      },
    })
  }

  const categories = [
    { id: "cat-marketing", name: "Marketing" },
    { id: "cat-writing", name: "Writing" },
    { id: "cat-design", name: "Design" },
    { id: "cat-productivity", name: "Productivity" },
  ] as const

  for (const c of categories) {
    await prisma.promptCategory.upsert({
      where: { id: c.id },
      update: { name: c.name },
      create: { id: c.id, name: c.name },
    })
  }

  const prompts = [
    {
      id: "prompt-m1",
      categoryId: "cat-marketing",
      title: "Write a high-converting landing page",
      description: "Turn one idea into a full hero + sections",
      body: "Create a landing page for: {{product}}. Audience: {{audience}}. Goals: {{goal}}. Include hero, 3 benefits, social proof placeholders, FAQs, and a CTA.",
    },
    {
      id: "prompt-m2",
      categoryId: "cat-marketing",
      title: "Ad variations in 10 minutes",
      description: "Generate multiple angles and hooks",
      body: "Generate 12 ad variations for {{offer}}. Provide 6 hooks, 3 primary texts, and 3 CTA options. Keep tone {{tone}}.",
    },
    {
      id: "prompt-w1",
      categoryId: "cat-writing",
      title: "Turn notes into a blog draft",
      description: "Structure + writing style",
      body: "Using these notes, write a blog draft: {{notes}}. Include outline, then full draft. Style: {{style}}. Tone: {{tone}}.",
    },
    {
      id: "prompt-w2",
      categoryId: "cat-writing",
      title: "Rewrite this to be clearer",
      description: "Shorter, cleaner, more direct",
      body: "Rewrite the following to be clearer and more concise. Keep meaning: {{text}}. Return only the rewritten text.",
    },
    {
      id: "prompt-d1",
      categoryId: "cat-design",
      title: "Create a minimal UI concept",
      description: "Simple layout + typography suggestions",
      body: "Design a minimal UI concept for {{app}}. Include layout description, spacing guidelines, and color suggestions using a zinc-ish palette.",
    },
    {
      id: "prompt-p1",
      categoryId: "cat-productivity",
      title: "Plan my week in 3 steps",
      description: "Break tasks into actionable chunks",
      body: "Given these tasks: {{tasks}}, create a weekly plan with priorities, time blocks, and a checklist. Keep it simple.",
    },
  ] as const

  for (const pr of prompts) {
    await prisma.prompt.upsert({
      where: { id: pr.id },
      update: {
        title: pr.title,
        description: pr.description,
        body: pr.body,
        categoryId: pr.categoryId,
      },
      create: {
        id: pr.id,
        title: pr.title,
        description: pr.description,
        body: pr.body,
        categoryId: pr.categoryId,
      },
    })
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e)
    void prisma.$disconnect()
    process.exit(1)
  })
