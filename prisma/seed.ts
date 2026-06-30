import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const passwordHash = await bcrypt.hash('password123', 10)

  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: { email: 'demo@example.com', name: 'Demo User', passwordHash },
  })

  const reviewer = await prisma.user.upsert({
    where: { email: 'reviewer@example.com' },
    update: {},
    create: { email: 'reviewer@example.com', name: 'Reviewer', passwordHash },
  })

  await prisma.task.upsert({
    where: { id: 'seed-task-1' },
    update: {},
    create: {
      id: 'seed-task-1',
      title: 'Prepare launch checklist',
      description: 'Create the first version of the team launch checklist.',
      status: 'IN_PROGRESS',
      creatorId: demoUser.id,
      assignees: {
        connect: [{ id: demoUser.id }, { id: reviewer.id }],
      },
      comments: {
        create: [
          {
            authorId: demoUser.id,
            content: 'Drafted the initial checklist items.',
          },
        ],
      },
    },
  })

  console.log('Seed ready: demo@example.com / password123')
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error)
    await prisma.$disconnect()
    process.exit(1)
  })
