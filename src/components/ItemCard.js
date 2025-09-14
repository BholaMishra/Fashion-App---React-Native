import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const itemWidth = (width - 48) / 2; // 48 = padding + margin

const ItemCard = ({ item, onSaveToggle }) => {
  const categoryColors = {
    'Crop': '#FF6B6B',
    'Striped': '#8B4513',
    'Denim': '#4682B4',
    'Wide Leg': '#8B4513',
    'Golden': '#FFD700',
    'Basic': '#666',
    'Casual': '#9ACD32',
    'Midi': '#9ACD32',
    'Tote': '#8B4513',
    'Crossbody': '#DEB887',
    'Heels': '#DEB887',
    'Flared': '#1A1A1A',
  };

  const getCategoryColor = (category) => {
    return categoryColors[category] || '#999';
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <TouchableOpacity
          style={styles.saveButton}
          onPress={() => onSaveToggle(item.id)}
        >
          <Ionicons
            name={item.saved ? 'bookmark' : 'bookmark-outline'}
            size={20}
            color={item.saved ? '#FF6B6B' : '#999'}
          />
        </TouchableOpacity>
        
        <View style={[styles.itemImage, { backgroundColor: item.image }]} />
        
        <View style={styles.itemInfo}>
          <View style={styles.categoryRow}>
            <View style={[styles.categoryDot, { backgroundColor: getCategoryColor(item.category) }]} />
            <Text style={styles.categoryText}>{item.category}</Text>
          </View>
          <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: itemWidth,
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    position: 'relative',
  },
  saveButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 1,
    padding: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 12,
  },
  itemImage: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    marginBottom: 12,
  },
  itemInfo: {
    flex: 1,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  categoryDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  categoryText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  itemName: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
    lineHeight: 18,
  },
});

export default ItemCard;