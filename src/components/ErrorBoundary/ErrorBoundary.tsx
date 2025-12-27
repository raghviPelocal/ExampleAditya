import {Images} from '@assets/Images';
import React, {Component, ReactNode} from 'react';
import {View, Text, Image, StyleSheet} from 'react-native';

interface ErrorBoundaryProps {
  tag?: string;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {hasError: false};
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    // Log error to an error reporting service
    console.error('Error caught by error boundary:', error, errorInfo);
    this.setState({hasError: true});
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.container}>
          <Image source={Images.errorImage} style={styles.errorImage} />
          <Text style={styles.errorMessage}>Oops! Something went wrong.</Text>
          <Text style={styles.errorDescription}>
            We apologize for the inconvenience. Please try again later.
          </Text>
        </View>
      );
    }
    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  errorImage: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
  errorMessage: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  errorDescription: {
    fontSize: 16,
    textAlign: 'center',
    color: '#888',
  },
});

export default ErrorBoundary;
