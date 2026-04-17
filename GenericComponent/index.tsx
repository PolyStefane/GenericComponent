// External Libraries
import React from 'react'

// Types
import { Props } from './types'

// Styles
import { Container } from './styles'

export const Input: React.FC<Props> = ({ title }) => {
  return <Container>{title}</Container>
}
