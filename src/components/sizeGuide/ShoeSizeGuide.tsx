import type { Language } from '../../shared/types';
import VisuallyHidden from '../VisuallyHidden';

interface ShoeSizeGuideProps {
  language: Language;
}

const ShoeSizeGuide = ({ language }: ShoeSizeGuideProps) => (
  <section>
    <h2>{language.shoeSizeGuideIntro}</h2>
    <p>{language.shoeSizeGuideNote}</p>
    <table className="size-guide-table">
      <VisuallyHidden as="caption">{language.footMeasurements}</VisuallyHidden>
      <thead>
        <tr>
          <th scope="col">
            <span>EU</span>
          </th>
          <th scope="col">
            <span>{language.footLength}</span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>
            <span>36</span>
          </td>
          <td>
            <span>22.5</span>
          </td>
        </tr>
        <tr>
          <td>
            <span>37</span>
          </td>
          <td>
            <span>23</span>
          </td>
        </tr>
        <tr>
          <td>
            <span>38</span>
          </td>
          <td>
            <span>23.5</span>
          </td>
        </tr>
        <tr>
          <td>
            <span>39</span>
          </td>
          <td>
            <span>24.5</span>
          </td>
        </tr>
        <tr>
          <td>
            <span>40</span>
          </td>
          <td>
            <span>25</span>
          </td>
        </tr>
        <tr>
          <td>
            <span>41</span>
          </td>
          <td>
            <span>25.5</span>
          </td>
        </tr>
        <tr>
          <td>
            <span>42</span>
          </td>
          <td>
            <span>26.5</span>
          </td>
        </tr>
        <tr>
          <td>
            <span>43</span>
          </td>
          <td>
            <span>27</span>
          </td>
        </tr>
        <tr>
          <td>
            <span>44</span>
          </td>
          <td>
            <span>27.5</span>
          </td>
        </tr>
        <tr>
          <td>
            <span>45</span>
          </td>
          <td>
            <span>28.5</span>
          </td>
        </tr>
        <tr>
          <td>
            <span>46</span>
          </td>
          <td>
            <span>29</span>
          </td>
        </tr>
      </tbody>
    </table>
  </section>
);

export default ShoeSizeGuide;
