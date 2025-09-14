import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const cardWidth = width - 32; // 32 = horizontal padding

const OutfitCard = ({ outfit }) => {
  return (
    <View style={styles.container}>
      <View style={styles.itemsContainer}>
        {outfit.items.map((item, index) => (
          <View key={index} style={styles.itemBox}>
            <View style={[styles.itemImage, { backgroundColor: item.image }]} />
          </View>
        ))}
      </View>
      
      <View style={styles.outfitInfo}>
        <Text style={styles.outfitTitle}>{outfit.title}</Text>
        <View style={styles.tagsContainer}>
          {outfit.tags.map((tag, index) => (
            <View key={index} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: cardWidth,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  itemsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  itemBox: {
    flex: 1,
    marginHorizontal: 4,
    aspectRatio: 0.8,
  },
  itemImage: {
    flex: 1,
    borderRadius: 12,
    backgroundColor: '#F5F5F5',
  },
  outfitInfo: {
    alignItems: 'flex-start',
  },
  outfitTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 8,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: '#F0F8FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 4,
    borderWidth: 1,
    borderColor: '#E0E8F0',
  },
  tagText: {
    fontSize: 12,
    color: '#4682B4',
    fontWeight: '500',
  },
});

export default OutfitCard;