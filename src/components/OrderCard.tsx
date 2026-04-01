import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Animated,
} from 'react-native';
import { Order, OrderStatus } from '../types/order';

interface OrderCardProps {
  order: Order;
  onStatusUpdate: (orderId: string, status: OrderStatus) => void;
  isUpdating: boolean;
}

const getStatusConfig = (status: OrderStatus) => {
  switch (status) {
    case 'pending':
      return {
        color: '#FFA500',
        bgColor: '#FFA50015',
        label: 'Pending',
        icon: '⏳',
      };
    case 'in_transit':
      return {
        color: '#3B82F6',
        bgColor: '#3B82F615',
        label: 'In Transit',
        icon: '🚚',
      };
    case 'delivered':
      return {
        color: '#10B981',
        bgColor: '#10B98115',
        label: 'Delivered',
        icon: '✅',
      };
    default:
      return {
        color: '#6B7280',
        bgColor: '#6B728015',
        label: status,
        icon: '📦',
      };
  }
};

const formatTimestamp = (timestamp: string): string => {
  const date = new Date(timestamp);
  const now = new Date();
  const diffInMinutes = Math.floor(
    (now.getTime() - date.getTime()) / (1000 * 60),
  );

  if (diffInMinutes < 1) return 'Just now';
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
  if (diffInMinutes < 2880) return 'Yesterday';
  return date.toLocaleDateString('en-NG', { month: 'short', day: 'numeric' });
};

export const OrderCard: React.FC<OrderCardProps> = ({
  order,
  onStatusUpdate,
  isUpdating,
}) => {
  const canUpdate = order.status !== 'delivered';
  const statusConfig = getStatusConfig(order.status);

  const getActionConfig = () => {
    if (order.status === 'pending') {
      return {
        label: 'Start Delivery',
        nextStatus: 'in_transit' as OrderStatus,
        color: '#3B82F6',
        icon: '🚚',
      };
    } else if (order.status === 'in_transit') {
      return {
        label: 'Mark Delivered',
        nextStatus: 'delivered' as OrderStatus,
        color: '#10B981',
        icon: '✅',
      };
    }
    return null;
  };

  const actionConfig = getActionConfig();
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.98,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View
      style={[styles.cardContainer, { transform: [{ scale: scaleAnim }] }]}
    >
      <View style={styles.card}>
        <View style={styles.header}>
          <View style={styles.customerInfo}>
            <Text style={styles.customerName}>{order.customerName}</Text>
            <View style={styles.phoneContainer}>
              <Text style={styles.phoneIcon}>📞</Text>
              <Text style={styles.phone}>{order.phone}</Text>
            </View>
          </View>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: statusConfig.bgColor },
            ]}
          >
            <Text style={styles.statusIcon}>{statusConfig.icon}</Text>
            <Text style={[styles.statusText, { color: statusConfig.color }]}>
              {statusConfig.label}
            </Text>
          </View>
        </View>

        <View style={styles.details}>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Gas Quantity</Text>
            <View style={styles.detailValueContainer}>
              <Text style={styles.detailIcon}>⛽</Text>
              <Text style={styles.detailValue}>{order.quantity}</Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Order Time</Text>
            <View style={styles.detailValueContainer}>
              <Text style={styles.detailIcon}>🕐</Text>
              <Text style={styles.detailValue}>
                {formatTimestamp(order.createdAt)}
              </Text>
            </View>
          </View>
        </View>

        {canUpdate && actionConfig && (
          <TouchableOpacity
            activeOpacity={0.8}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            onPress={() => onStatusUpdate(order.id, actionConfig.nextStatus)}
            disabled={isUpdating}
            style={[
              styles.actionButton,
              { backgroundColor: actionConfig.color },
            ]}
          >
            {isUpdating ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <>
                <Text style={styles.actionButtonIcon}>{actionConfig.icon}</Text>
                <Text style={styles.actionButtonText}>
                  {actionConfig.label}
                </Text>
              </>
            )}
          </TouchableOpacity>
        )}
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    marginHorizontal: 16,
    marginVertical: 8,
  },
  card: {
    backgroundColor: '#1F2937',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#374151',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  customerInfo: {
    flex: 1,
  },
  customerName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  phoneIcon: {
    fontSize: 12,
    marginRight: 4,
    opacity: 0.7,
  },
  phone: {
    fontSize: 13,
    color: '#9CA3AF',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  statusIcon: {
    fontSize: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#374151',
  },
  detailItem: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 11,
    color: '#9CA3AF',
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  detailValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailIcon: {
    fontSize: 14,
  },
  detailValue: {
    fontSize: 15,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  divider: {
    width: 1,
    backgroundColor: '#374151',
    marginHorizontal: 16,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  actionButtonIcon: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
