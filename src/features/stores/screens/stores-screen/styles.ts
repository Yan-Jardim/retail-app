import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  emptyStateCard: {
    backgroundColor: '#FFFFFF',
    borderColor: '#DCE6DF',
    borderRadius: 24,
    borderWidth: 1,
    padding: 24,
  },
  emptyStateDescription: {
    color: '#607267',
    lineHeight: 22,
    marginTop: 8,
  },
  emptyStateTitle: {
    color: '#173126',
    fontSize: 18,
    fontWeight: '700',
  },
  errorText: {
    color: '#B42318',
  },
  heroActionButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#E8F3EC',
    borderRadius: 16,
  },
  heroActionButtonText: {
    color: '#103B2A',
  },
  loadingCard: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 32,
  },
  loadingText: {
    color: '#607267',
    marginTop: 12,
  },
  toastContainer: {
    marginBottom: 96,
  },
});
