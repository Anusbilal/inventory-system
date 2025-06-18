import React from 'react';
import { View, Text, StyleSheet, StyleProp, TextStyle } from 'react-native';
import { COLORS, TYPOGRAPHY } from '~/constants';

export type TableHeader = {
  title: string;
  style?: StyleProp<TextStyle>;
};

type TableProps = {
  headers: TableHeader[];
  children: React.ReactNode;
};

const Table = ({ headers, children }: TableProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {headers.map((header, index) => (
          <Text key={index} style={[styles.cell, header.style]}>
            {header?.title}
          </Text>
        ))}
      </View>

      {/* Table Rows */}

      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
    width: '100%',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 36,
    backgroundColor: COLORS.grey100,
    gap: 18,
    paddingHorizontal: 20,
  },
  cell: {
    flex: 1,
    ...TYPOGRAPHY.heading4,
    textAlign: 'left',
    color: COLORS.black,
    textTransform: 'capitalize',
    textAlignVertical: 'center',
    includeFontPadding: false,
  },
});

export default Table;
