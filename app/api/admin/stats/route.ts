import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || session.user.role !== 'admin') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Get total users
    const totalUsers = await prisma.user.count();

    // Get total subscriptions
    const totalSubscriptions = await prisma.subscription.count();

    // Get active subscriptions
    const activeSubscriptions = await prisma.subscription.count({
      where: { status: 'active' },
    });

    // Get total revenue
    const payments = await prisma.payment.findMany({
      where: { status: 'succeeded' },
      select: { amount: true },
    });

    const totalRevenue = payments.reduce((sum: number, payment: { amount: number }) => sum + payment.amount, 0);

    return NextResponse.json({
      totalUsers,
      totalSubscriptions,
      activeSubscriptions,
      totalRevenue,
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
